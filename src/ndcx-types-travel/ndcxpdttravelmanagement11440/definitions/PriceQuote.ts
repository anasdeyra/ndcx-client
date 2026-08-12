import { Commission2 } from "./Commission2";

/**
 * PriceQuote
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PriceQuote {
    /** xs:decimal */
    Amount?: number;
    /** xs:dateTime */
    QuoteDateTime?: Date;
    /** TextType|xs:string */
    SourceText?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** Commission */
    Commission?: Commission2;
}
