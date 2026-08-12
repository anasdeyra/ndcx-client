import { Remark7 } from "./Remark7";
import { PromotionIssuer4 } from "./PromotionIssuer4";

/**
 * Promotion
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Promotion4 {
    /** ID_Type|xs:token */
    PromotionID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Remark[] */
    Remark?: Array<Remark7>;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer4;
}
