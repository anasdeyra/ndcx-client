
/**
 * document
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Document {
    /** NumericString_Length3To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** NumericString_Length10To10|xs:string|minLength,maxLength */
    ticketNumber?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    ticketNumberCd?: string;
    /** NumericInteger_Length2To2|xs:integer|pattern */
    lastConjuction?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    lastConjuctionCD?: string;
}
