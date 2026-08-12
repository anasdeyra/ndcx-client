import { PromotionIssuer3 } from "./PromotionIssuer3";
import { Remark6 } from "./Remark6";

/**
 * PromotionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PromotionCriteria1 {
    /** ID_Type|xs:token */
    PromotionID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer3;
    /** Remark[] */
    Remark?: Array<Remark6>;
}
