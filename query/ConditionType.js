class ConditionType {

    #value;

    constructor(value) {
        this.#value = value;
    }

    value() {
        return this.#value;
    }

}

const EQ = new ConditionType("EQ");
const NE = new ConditionType("NE");
const LT = new ConditionType("LT");
const LTE = new ConditionType("LTE");
const GT = new ConditionType("GT");
const GTE = new ConditionType("GTE");
const LIKE = new ConditionType("LIKE");
const NOT_LIKE = new ConditionType("NOT_LIKE");
const LIKE_REGEX = new ConditionType("LIKE_REGEX");
const NOT_LIKE_REGEX = new ConditionType("NOT_LIKE_REGEX");
const IN = new ConditionType("IN");
const NOT_IN = new ConditionType("NOT_IN");
const BETWEEN = new ConditionType("BETWEEN");
const NOT_BETWEEN = new ConditionType("NOT_BETWEEN");

export {
    ConditionType,
    EQ,
    NE,
    LT,
    LTE,
    GT,
    GTE,
    LIKE,
    NOT_LIKE,
    LIKE_REGEX,
    NOT_LIKE_REGEX,
    IN,
    NOT_IN,
    BETWEEN,
    NOT_BETWEEN,
};
