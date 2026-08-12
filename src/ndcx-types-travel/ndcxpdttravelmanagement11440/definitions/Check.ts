
/**
 * Check
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Check {
    /** NumberType|xs:decimal */
    CheckNumber?: number;
    /** NameType|xs:token */
    PayeeName?: string;
    /** DateType|xs:date */
    SignedDate?: Date;
}
