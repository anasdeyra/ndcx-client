
/**
 * Check
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Check8 {
    /** NumberType|xs:decimal */
    Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    PayeeName?: string;
    /** DateType|xs:date */
    SignedDate?: Date;
}
