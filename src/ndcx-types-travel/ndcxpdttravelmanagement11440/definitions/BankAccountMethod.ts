import { CheckNumber } from "./CheckNumber";

/**
 * BankAccountMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface BankAccountMethod {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** CheckNumber */
    CheckNumber?: CheckNumber;
}
