
/**
 * Pre-paidCertificate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PrePaidCertificate2 {
    /** TextType|xs:string */
    AppText?: string;
    /** DateTimeType|xs:dateTime */
    EffectiveDateTime?: Date;
    /** DateTimeType|xs:dateTime */
    ExpiryDateTime?: Date;
    /** NumberType|xs:decimal */
    Number?: number;
}
