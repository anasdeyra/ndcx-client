import { Address5 } from "./Address5";

/**
 * DirectBill
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface DirectBill1 {
    /** ProperNameSimpleType|xs:string|maxLength */
    DirectBillID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    CompanyName?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    ContactName?: string;
    /** Address */
    Address?: Address5;
}
