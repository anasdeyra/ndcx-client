
/**
 * BilateralProcessTimeLimit
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BilateralProcessTimeLimit {
    /** NameType|xs:token */
    Name?: string;
    /** DateTimeType|xsd:dateTime */
    TimeLimitDateTime?: Date;
    /** TextType|xs:string */
    DescText?: string;
}
