/// FieldPolicyNodeConverter
///
/// - FieldPolicy -> Node 采用严格编码.

// ************************* FieldPolicy *************************

/// fieldPolicy 不允许 null.
function fieldPolicyToNode(fieldPolicy) {
    if (fieldPolicy == null) {
        throw new Error("fieldPolicy cannot be null");
    }

    return {
        "@type": "FieldPolicy",
        "filterMode": filterModeToNode(fieldPolicy.getFilterMode()),
        "fieldNames": fieldPolicy.getFieldNames(),
        "virtualFields": virtualFieldsToNode(fieldPolicy.getVirtualFields()),
        "assignFields": assignFieldsToNode(fieldPolicy.getAssignFields()),
        "ignoreNull": fieldPolicy.getIgnoreNull(),
        "ignoreNulls": fieldPolicy.getIgnoreNulls(),
    };
}

// ************************* FilterMode *************************

/// filterMode 永不可能为 null.
function filterModeToNode(filterMode) {
    return filterMode.value();
}

// ************************* VirtualField *************************

/// virtualFields 永不可能为 null.
function virtualFieldsToNode(virtualFields) {
    let node = [];
    for (let virtualField of virtualFields) {
        node.push(virtualFieldToNode(virtualField));
    }
    return node;
}

/// virtualField 永不可能为 null.
function virtualFieldToNode(virtualField) {
    return {
        "@type": "VirtualField",
        "virtualFieldName": virtualField.virtualFieldName(),
        "expression": virtualField.expression(),
    };
}

// ************************* AssignField *************************

/// assignFields 永不可能为 null.
function assignFieldsToNode(assignFields) {
    let node = [];
    for (let assignField of assignFields) {
        node.push(assignFieldToNode(assignField));
    }
    return node;
}

/// assignField 永不可能为 null.
function assignFieldToNode(assignField) {
    return {
        "@type": "AssignField",
        "fieldName": assignField.fieldName(),
        "expression": assignField.expression(),
    };
}

export {
    fieldPolicyToNode,
};
