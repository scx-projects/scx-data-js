import {FieldPolicyLike} from "./FieldPolicyLike.js";
import {FieldPolicyImpl} from "./FieldPolicyImpl.js";
import {EXCLUDED} from "./FilterMode.js";

class AssignField extends FieldPolicyLike {

    #fieldName;
    #expression;

    constructor(fieldName, expression) {
        super();
        if (fieldName == null) {
            throw new Error("fieldName cannot be null");
        }
        if (expression == null) {
            throw new Error("expression cannot be null");
        }
        this.#fieldName = fieldName;
        this.#expression = expression;
    }

    fieldName() {
        return this.#fieldName;
    }

    expression() {
        return this.#expression;
    }

    toFieldPolicy() {
        // 默认包含所有 (includeAll)
        return new FieldPolicyImpl(EXCLUDED).assignFields(this);
    }

}

export {
    AssignField,
};
