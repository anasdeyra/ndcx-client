
/**
 * carbonEmissionByCabin
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CarbonEmissionByCabin {
    /** AlphaString_Length0To1|xs:string|minLength,maxLength */
    cabin?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    quantity?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    gasCode?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    gasUnit?: string;
}
