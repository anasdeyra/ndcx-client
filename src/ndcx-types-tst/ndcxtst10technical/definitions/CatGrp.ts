import { CatInfo } from "./CatInfo";
import { MonInfo } from "./MonInfo";
import { MnrTimeBoundPenalties } from "./MnrTimeBoundPenalties";
import { StatusInfo } from "./StatusInfo";

/** catGrp */
export interface CatGrp {
    /** catInfo */
    catInfo?: CatInfo;
    /** monInfo */
    monInfo?: MonInfo;
    /** mnrTimeBoundPenalties[] */
    mnrTimeBoundPenalties?: Array<MnrTimeBoundPenalties>;
    /** statusInfo */
    statusInfo?: StatusInfo;
}
