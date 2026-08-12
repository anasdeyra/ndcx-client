import { AttributeDetails21 } from "./AttributeDetails21";
import { DummyNet13 } from "./DummyNet13";

/**
 * otherPricingInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface OtherPricingInfo {
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails21>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet13;
}
