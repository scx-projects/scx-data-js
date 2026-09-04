import {QueryLike} from "./QueryLike.js";
import {QueryImpl} from "./QueryImpl.js";

class Condition extends QueryLike {

    #selector;
    #conditionType;
    #value1;
    #value2;
    #useExpression;
    #useExpressionValue;
    #skipIfInfo;

    constructor(selector, conditionType, value1, value2, useExpression, useExpressionValue, skipIfInfo) {
        super();
        if (selector == null) {
            throw new Error("selector cannot be null");
        }
        if (conditionType == null) {
            throw new Error("conditionType cannot be null");
        }
        if (skipIfInfo == null) {
            throw new Error("skipIfInfo cannot be null");
        }
        this.#selector = selector;
        this.#conditionType = conditionType;
        this.#value1 = value1;
        this.#value2 = value2;
        this.#useExpression = useExpression;
        this.#useExpressionValue = useExpressionValue;
        this.#skipIfInfo = skipIfInfo;
    }

    selector() {
        return this.#selector;
    }

    conditionType() {
        return this.#conditionType;
    }

    value1() {
        return this.#value1;
    }

    value2() {
        return this.#value2;
    }

    useExpression() {
        return this.#useExpression;
    }

    useExpressionValue() {
        return this.#useExpressionValue;
    }

    skipIfInfo() {
        return this.#skipIfInfo;
    }

    toQuery() {
        return new QueryImpl().where(this);
    }

}

export {
    Condition,
};
