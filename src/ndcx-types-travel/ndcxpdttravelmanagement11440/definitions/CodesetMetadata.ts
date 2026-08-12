import { AugmentationPoint } from "./AugmentationPoint";
import { Source } from "./Source";
import { OtherLanguage } from "./OtherLanguage";

/**
 * CodesetMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CodesetMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Source */
    Source?: Source;
    /** OtherLanguage */
    OtherLanguage?: OtherLanguage;
}
