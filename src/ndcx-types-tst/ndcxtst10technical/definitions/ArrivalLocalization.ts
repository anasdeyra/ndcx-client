import { ArrivalPointDetails } from "./ArrivalPointDetails";
import { DepMultiCity } from "./DepMultiCity";
import { AttributeDetails1 } from "./AttributeDetails1";

/**
 * arrivalLocalization
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ArrivalLocalization {
    /** arrivalPointDetails */
    arrivalPointDetails?: ArrivalPointDetails;
    /** arrivalMultiCity[] */
    arrivalMultiCity?: Array<DepMultiCity>;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails1>;
}
