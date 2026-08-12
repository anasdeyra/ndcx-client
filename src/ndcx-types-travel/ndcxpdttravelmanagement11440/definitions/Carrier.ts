
/**
 * Carrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Carrier {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    AirlineDesigCode?: string;
    /** IndType|xs:boolean */
    DuplicateDesigInd?: boolean;
    /** NameType|xs:token */
    Name?: string;
}
