import { PromotionIssuer5 } from "./PromotionIssuer5";
import { Remark10 } from "./Remark10";

/**
 * PromotionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PromotionCriteria2 {
    /** ID_Type|xs:token */
    PromotionID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer5;
    /** Remark[] */
    Remark?: Array<Remark10>;
}
