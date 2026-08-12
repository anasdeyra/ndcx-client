
/**
 * Check
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Check4 {
    /** NumberType|xs:decimal */
    Number?: number;
    /** ProperNameType|xs:token|minLength,maxLength */
    PayeeName?: string;
    /** DateType|xs:date */
    SignedDate?: Date;
}
