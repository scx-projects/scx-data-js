class SkipIfInfo {

    #skipIfNull;
    #skipIfEmptyList;
    #skipIfEmptyString;
    #skipIfBlankString;

    constructor(skipIfNull, skipIfEmptyList, skipIfEmptyString, skipIfBlankString) {
        this.#skipIfNull = skipIfNull;
        this.#skipIfEmptyList = skipIfEmptyList;
        this.#skipIfEmptyString = skipIfEmptyString;
        this.#skipIfBlankString = skipIfBlankString;
    }

    skipIfNull() {
        return this.#skipIfNull;
    }

    skipIfEmptyList() {
        return this.#skipIfEmptyList;
    }

    skipIfEmptyString() {
        return this.#skipIfEmptyString;
    }

    skipIfBlankString() {
        return this.#skipIfBlankString;
    }

}

export {
    SkipIfInfo,
};
