import { SourceType } from "./SourceType";
import { OriginatorDetails1 } from "./OriginatorDetails1";

/**
 * targetOffice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRQ_11_1_1A`
 */
export interface TargetOffice {
    /** sourceType */
    sourceType?: SourceType;
    /** originatorDetails */
    originatorDetails?: OriginatorDetails1;
}
