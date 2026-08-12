import { Pos } from "./Pos";
import { Flight } from "./Flight";
import { CodeShare } from "./CodeShare";

/**
 * customerTransactionData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CustomerTransactionData {
    /** pos */
    pos?: Pos;
    /** flight */
    flight?: Flight;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    connection?: string;
    /** codeShare */
    codeShare?: CodeShare;
}
