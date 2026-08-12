
/**
 * oversale
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Oversale {
    /** NumericDecimal_Length1To3|xs:decimal */
    oversaleNumber?: number;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    oversaleIndicator?: Array<string>;
}
