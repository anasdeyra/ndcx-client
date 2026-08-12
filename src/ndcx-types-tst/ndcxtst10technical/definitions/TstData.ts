import { TstGeneralInformation } from "./TstGeneralInformation";
import { FreetextData } from "./FreetextData";
import { FareBasisInfo } from "./FareBasisInfo";
import { FareData } from "./FareData";
import { SelectionDetails1 } from "./SelectionDetails1";
import { ReferenceForRecordLocator } from "./ReferenceForRecordLocator";

/** tstData */
export interface TstData {
    /** tstGeneralInformation */
    tstGeneralInformation?: TstGeneralInformation;
    /** tstFreetext[] */
    tstFreetext?: Array<FreetextData>;
    /** fareBasisInfo */
    fareBasisInfo?: FareBasisInfo;
    /** fareData */
    fareData?: FareData;
    /** segmentAssociation */
    segmentAssociation?: SelectionDetails1;
    /** referenceForTstData */
    referenceForTstData?: ReferenceForRecordLocator;
}
