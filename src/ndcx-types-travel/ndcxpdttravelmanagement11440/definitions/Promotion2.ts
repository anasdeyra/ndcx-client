import { Remark3 } from "./Remark3";
import { PromotionIssuer1 } from "./PromotionIssuer1";

/**
 * Promotion
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Promotion2 {
    /** ID_Type|xs:token */
    PromotionID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Remark[] */
    Remark?: Array<Remark3>;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer1;
}
