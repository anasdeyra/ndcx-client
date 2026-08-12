import { Element2 } from "./Element2";

/**
 * cancelElements
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRXCL_22_1_1A`
 */
export interface CancelElements {
    /** AMA_EDICodesetType_Length1|xs:string|pattern */
    entryType?: string;
    /** element[] */
    element?: Array<Element2>;
}
