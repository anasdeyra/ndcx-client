import { Mnr } from "./Mnr";
import { MnrDetails } from "./MnrDetails";

/** mnrGrp */
export interface MnrGrp {
    /** mnr */
    mnr?: Mnr;
    /** mnrDetails[] */
    mnrDetails?: Array<MnrDetails>;
}
