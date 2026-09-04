import {EXCLUDED, INCLUDED} from "./FilterMode.js";
import {FieldPolicy} from "./FieldPolicy.js";
import {AssignField} from "./AssignField.js";
import {VirtualField} from "./VirtualField.js";

class FieldPolicyImpl extends FieldPolicy {

    #filterMode;
    #fieldNames;
    #ignoreNulls;
    #virtualFields;
    #assignFields;
    #ignoreNull;

    constructor(filterMode) {
        super();
        if (filterMode == null) {
            throw new Error("filterMode cannot be null");
        }
        this.#filterMode = filterMode;
        this.#fieldNames = new Set(); // 需要保证顺序
        this.#virtualFields = [];
        this.#assignFields = [];
        this.#ignoreNulls = new Map(); // 需要保证顺序
        this.#ignoreNull = true;
    }

    include(...fieldNames) {
        if (this.#filterMode === INCLUDED) {
            return this.addFieldNames(...fieldNames);
        } else if (this.#filterMode === EXCLUDED) {
            return this.removeFieldNames(...fieldNames);
        }
    }

    exclude(...fieldNames) {
        if (this.#filterMode === INCLUDED) {
            return this.removeFieldNames(...fieldNames);
        } else if (this.#filterMode === EXCLUDED) {
            return this.addFieldNames(...fieldNames);
        }
    }

    getFilterMode() {
        return this.#filterMode;
    }

    getFieldNames() {
        return Array.from(this.#fieldNames);
    }

    clearFieldNames() {
        this.#fieldNames.clear();
        return this;
    }

    virtualFields(...virtualFields) {
        if (virtualFields == null) {
            throw new Error("virtualFields cannot be null");
        }
        let newVirtualFields = [];
        for (let virtualField of virtualFields) {
            if (virtualField != null) {
                newVirtualFields.push(virtualField);
            }
        }
        this.#virtualFields = newVirtualFields;
        return this;
    }

    getVirtualFields() {
        return this.#virtualFields;
    }

    clearVirtualFields() {
        this.#virtualFields = [];
        return this;
    }

    virtualField(name, expression) {
        this.#virtualFields.push(new VirtualField(name, expression));
        return this;
    }

    ignoreNull(ignoreNull) {
        this.#ignoreNull = ignoreNull;
        return this;
    }

    ignoreNull_(fieldName, ignoreNull) {
        if (fieldName == null) {
            throw new Error("fieldName cannot be null");
        }
        this.#ignoreNulls.set(fieldName, ignoreNull);
        return this;
    }

    assignFields(...assignFields) {
        if (assignFields == null) {
            throw new Error("assignFields cannot be null");
        }
        let newAssignFields = [];
        for (let assignField of assignFields) {
            if (assignField != null) {
                newAssignFields.push(assignField);
            }
        }
        this.#assignFields = newAssignFields;
        return this;
    }

    getIgnoreNull() {
        return this.#ignoreNull;
    }

    getIgnoreNulls() {
        return Object.fromEntries(this.#ignoreNulls);
    }

    getAssignFields() {
        return this.#assignFields;
    }

    clearIgnoreNulls() {
        this.#ignoreNulls.clear();
        return this;
    }

    clearAssignFields() {
        this.#assignFields = [];
        return this;
    }

    removeIgnoreNull(fieldName) {
        if (fieldName == null) {
            throw new Error("fieldName cannot be null");
        }
        this.#ignoreNulls.delete(fieldName);
        return this;
    }

    assignField(fieldName, expression) {
        this.#assignFields.push(new AssignField(fieldName, expression));
        return this;
    }

    addFieldNames(...fieldNames) {
        if (fieldNames == null) {
            throw new Error("fieldNames cannot be null");
        }
        for (const fieldName of fieldNames) {
            if (fieldName != null) {
                this.#fieldNames.add(fieldName);
            }
        }
        return this;
    }

    removeFieldNames(...fieldNames) {
        if (fieldNames == null) {
            throw new Error("fieldNames cannot be null");
        }
        for (const fieldName of fieldNames) {
            if (fieldName != null) {
                this.#fieldNames.delete(fieldName);
            }
        }
        return this;
    }

}

export {FieldPolicyImpl};
