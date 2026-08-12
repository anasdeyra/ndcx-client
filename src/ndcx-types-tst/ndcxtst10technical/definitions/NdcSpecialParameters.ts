import { NdcParameterIdentification } from "./NdcParameterIdentification";
import { NdcLoyaltyProgram } from "./NdcLoyaltyProgram";
import { NdcSpecialFares } from "./NdcSpecialFares";
import { TravellerDetails } from "./TravellerDetails";

/**
 * ndcSpecialParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface NdcSpecialParameters {
    /** ndcParameterIdentification */
    ndcParameterIdentification?: NdcParameterIdentification;
    /** ndcLoyaltyProgram */
    ndcLoyaltyProgram?: NdcLoyaltyProgram;
    /** ndcSpecialFares */
    ndcSpecialFares?: NdcSpecialFares;
    /** travellerDetails[] */
    travellerDetails?: Array<TravellerDetails>;
}
