import {Query} from "./Query.js";
import {toUseExpression} from "./BuildControl.js";
import {OrderBy} from "./OrderBy.js";
import {ASC, DESC} from "./OrderByType.js";

class QueryImpl extends Query {

    #where;
    #orderBys;
    #offset;
    #limit;

    constructor() {
        super();
        this.#where = null;
        this.#orderBys = [];
        this.#offset = null;
        this.#limit = null;
    }

    where(where) {
        this.#where = where;
        return this;
    }

    orderBys(...orderBys) {
        if (orderBys == null) {
            throw new Error("orderBys cannot be null");
        }
        let newOrderBys = [];
        for (let orderBy of orderBys) {
            if (orderBy != null) {
                newOrderBys.push(orderBy);
            }
        }
        this.#orderBys = newOrderBys;
        return this;
    }

    offset(offset) {
        if (offset < 0) {
            throw new Error("offset must be >= 0");
        }
        this.#offset = offset;
        return this;
    }

    limit(limit) {
        if (limit < 0) {
            throw new Error("limit must be >= 0");
        }
        this.#limit = limit;
        return this;
    }

    getWhere() {
        return this.#where;
    }

    getOrderBys() {
        return this.#orderBys;
    }

    getOffset() {
        return this.#offset;
    }

    getLimit() {
        return this.#limit;
    }

    clearWhere() {
        this.#where = null;
        return this;
    }

    clearOrderBys() {
        this.#orderBys = [];
        return this;
    }

    clearOffset() {
        this.#offset = null;
        return this;
    }

    clearLimit() {
        this.#limit = null;
        return this;
    }

    orderBy(...orderBys) {
        if (orderBys == null) {
            throw new Error("orderBys cannot be null");
        }
        for (let orderBy of orderBys) {
            if (orderBy != null) {
                this.#orderBys.push(orderBy);
            }
        }
        return this;
    }

    asc(selector, ...controls) {
        this.orderBy(asc(selector, ...controls));
        return this;
    }

    desc(selector, ...controls) {
        this.orderBy(desc(selector, ...controls));
        return this;
    }

}

// 防止循环依赖 QueryBuilder 这里拷贝一份

function orderBy(selector, orderByType, ...controls) {
    let useExpression = toUseExpression(...controls);
    return new OrderBy(selector, orderByType, useExpression);
}

function asc(name, ...options) {
    return orderBy(name, ASC, ...options);
}

function desc(name, ...options) {
    return orderBy(name, DESC, ...options);
}

export {QueryImpl};
