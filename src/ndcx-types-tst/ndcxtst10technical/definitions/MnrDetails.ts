import { MnrRef } from "./MnrRef";
import { DateInfo1 } from "./DateInfo1";
import { CatGrp } from "./CatGrp";

/** mnrDetails */
export interface MnrDetails {
    /** mnrRef */
    mnrRef?: MnrRef;
    /** dateInfo[] */
    dateInfo?: Array<DateInfo1>;
    /** catGrp[] */
    catGrp?: Array<CatGrp>;
}
