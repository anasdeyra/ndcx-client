import { PromotionIssuer } from "./PromotionIssuer";
import { Remark } from "./Remark";

/**
 * PromotionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PromotionCriteria {
    /** ID_Type|xsd:token */
    PromotionID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** PromotionIssuer */
    PromotionIssuer?: PromotionIssuer;
    /** Remark[] */
    Remark?: Array<Remark>;
}
