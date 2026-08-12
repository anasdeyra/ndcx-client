import { DeparturePoint } from "./DeparturePoint";
import { DepMultiCity } from "./DepMultiCity";
import { FirstPnrSegmentRef } from "./FirstPnrSegmentRef";
import { AttributeDetails1 } from "./AttributeDetails1";

/**
 * departureLocalization
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface DepartureLocalization {
    /** departurePoint */
    departurePoint?: DeparturePoint;
    /** depMultiCity[] */
    depMultiCity?: Array<DepMultiCity>;
    /** firstPnrSegmentRef */
    firstPnrSegmentRef?: FirstPnrSegmentRef;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails1>;
}
