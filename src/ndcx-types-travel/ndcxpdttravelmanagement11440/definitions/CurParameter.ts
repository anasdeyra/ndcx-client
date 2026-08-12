
/**
 * CurParameter
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CurParameter {
    /** CurCodeType|CurCodeContentType */
    CurCode?: string;
    /** CurAppCodeType|CurAppCodeContentType */
    AppCode?: string;
    /** NumberType|xs:decimal */
    DecimalsAllowedNumber?: number;
}
