import { FareProductDetail2 } from "./FareProductDetail2";
import { CorporateInfo1 } from "./CorporateInfo1";

/**
 * ndcSpecialFares
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface NdcSpecialFares {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    carrierId?: string;
    /** fareProductDetail[] */
    fareProductDetail?: Array<FareProductDetail2>;
    /** corporateInfo[] */
    corporateInfo?: Array<CorporateInfo1>;
}
