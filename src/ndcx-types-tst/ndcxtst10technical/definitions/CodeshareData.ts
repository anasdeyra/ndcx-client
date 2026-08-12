import { CodeShareDetails1 } from "./CodeShareDetails1";

/**
 * codeshareData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CodeshareData {
    /** codeshareDetails */
    codeshareDetails?: CodeShareDetails1;
    /** otherCodeshareDetails[] */
    otherCodeshareDetails?: Array<CodeShareDetails1>;
}
