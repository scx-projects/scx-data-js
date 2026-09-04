import {QueryImpl} from "./QueryImpl.js";
import {QueryLike} from "./QueryLike.js";

class OrderBy extends QueryLike {

    #selector;
    #orderByType;
    #useExpression;

    constructor(selector, orderByType, useExpression) {
        super();
        if (selector == null) {
            throw new Error("selector cannot be null");
        }
        if (orderByType == null) {
            throw new Error("orderByType cannot be null");
        }
        this.#selector = selector;
        this.#orderByType = orderByType;
        this.#useExpression = useExpression;
    }

    selector() {
        return this.#selector;
    }

    orderByType() {
        return this.#orderByType;
    }

    useExpression() {
        return this.#useExpression;
    }

    toQuery() {
        return new QueryImpl().orderBy(this);
    }

}

export {OrderBy};
