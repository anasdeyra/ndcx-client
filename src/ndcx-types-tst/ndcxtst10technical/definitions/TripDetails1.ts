import { TrainProductInfo } from "./TrainProductInfo";
import { TripDateTime } from "./TripDateTime";
import { DepLocation } from "./DepLocation";
import { RailLeg } from "./RailLeg";

/**
 * tripDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TripDetails1 {
    /** trainProductInfo */
    trainProductInfo?: TrainProductInfo;
    /** tripDateTime[] */
    tripDateTime?: Array<TripDateTime>;
    /** depLocation */
    depLocation?: DepLocation;
    /** arrLocation */
    arrLocation?: DepLocation;
    /** railLeg[] */
    railLeg?: Array<RailLeg>;
}
