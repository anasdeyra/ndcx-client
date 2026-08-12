import { Address3 } from "./Address3";

/**
 * DirectBillMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface DirectBillMethod {
    /** ProperNameSimpleType|xs:string|maxLength */
    DirectBillID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    CompanyName?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    ContactName?: string;
    /** Address */
    Address?: Address3;
}
