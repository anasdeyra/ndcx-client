import { PaxRefId1 } from "./PaxRefId1";
import { PromotionIssuer2 } from "./PromotionIssuer2";
import { Remark4 } from "./Remark4";

/**
 * Promotion
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Promotion3 {
    /** ID_Type|xs:token */
    PromotionID?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** PaxRefID[] */
    PaxRefID?: Array<PaxRefId1>;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer2;
    /** Remark[] */
    Remark?: Array<Remark4>;
}
