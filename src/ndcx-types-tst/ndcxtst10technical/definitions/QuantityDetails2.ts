
/**
 * quantityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QuantityDetails2 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    qualifier?: string;
    /** NumericDecimal_Length1To15|xs:decimal */
    value?: number;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    unit?: string;
}
