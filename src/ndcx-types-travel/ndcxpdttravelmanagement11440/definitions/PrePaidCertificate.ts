
/**
 * Pre-paidCertificate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PrePaidCertificate {
    /** TextType|xs:string */
    AppText?: string;
    /** DateTimeType|xsd:dateTime */
    EffectiveDateTime?: Date;
    /** DateTimeType|xsd:dateTime */
    ExpiryDateTime?: Date;
    /** NumberType|xs:decimal */
    Number?: number;
}
