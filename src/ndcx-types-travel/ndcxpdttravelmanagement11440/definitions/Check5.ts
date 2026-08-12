
/**
 * Check
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Check5 {
    /** NumberType|xs:decimal */
    Number?: number;
    /** ProperNameValue|xs:token|minLength,maxLength */
    PayeeName?: string;
    /** DateType|xs:date */
    SignedDate?: Date;
}
