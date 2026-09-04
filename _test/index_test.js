import {desc, eq, fieldPolicyToNode, include, queryToNode, whereClause} from "../index.js";

let query1 = eq("name", 123).asc("name").desc("age");

let queryNode1 = queryToNode(query1);

console.log(queryNode1);

let query2 = desc("name").where(whereClause("age = 10"));

let queryNode2 = queryToNode(query2);

console.log(queryNode2);

let fieldPolicy1 = include("name").ignoreNull_("aaaa", true).assignField("name", "name + 1");

let fieldPolicyNode1 = fieldPolicyToNode(fieldPolicy1);

console.log(fieldPolicyNode1);
