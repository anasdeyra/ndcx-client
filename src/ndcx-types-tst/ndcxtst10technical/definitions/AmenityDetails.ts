
/**
 * amenityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AmenityDetails {
    /** NumericString_Length1To3|xs:string|annotation */
    amenityReference?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    amenityType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    amenityAttribute?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    isChargeable?: string;
    /** NumericDecimal_Length1To4|xs:decimal */
    seatSpace?: number;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    seatSpaceUnit?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    seatFlateness?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    rowLayout?: string;
}
