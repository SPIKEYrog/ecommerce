class ApiFeatures {
    constructor(query, queryStr) {
        this.query = query;
        this.queryStr = queryStr;
    }

    // Search by keyword
    search() {
        const keyword = this.queryStr.keyword
            ? { name: { $regex: this.queryStr.keyword, $options: 'i' } }
            : {};
        this.query = this.query.find({ ...keyword });
        return this;
    }

    // Filter by fields (price, rating, category, etc.)
    filter() {
        const queryCopy = { ...this.queryStr };
        const removeFields = ['keyword', 'page', 'limit', 'sort', 'fields'];
        removeFields.forEach((key) => delete queryCopy[key]);

        // Advanced filtering (gte, gt, lte, lt)
        let queryStr = JSON.stringify(queryCopy);
        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, (match) => `$${match}`);
        this.query = this.query.find(JSON.parse(queryStr));
        return this;
    }

    // Sort
    sort() {
        if (this.queryStr.sort) {
            const sortBy = this.queryStr.sort.split(',').join(' ');
            this.query = this.query.sort(sortBy);
        } else {
            this.query = this.query.sort('-createdAt');
        }
        return this;
    }

    // Field limiting
    limitFields() {
        if (this.queryStr.fields) {
            const fields = this.queryStr.fields.split(',').join(' ');
            this.query = this.query.select(fields);
        }
        return this;
    }

    // Pagination
    paginate(resultPerPage) {
        const page = parseInt(this.queryStr.page, 10) || 1;
        const limit = parseInt(this.queryStr.limit, 10) || resultPerPage;
        const skip = (page - 1) * limit;
        this.query = this.query.skip(skip).limit(limit);
        this.page = page;
        this.limit = limit;
        return this;
    }
}

module.exports = ApiFeatures;
