import { CompanyInfo } from "./CompanyInfo";
import { UpdatePermission } from "./UpdatePermission";
import { TripDetails1 } from "./TripDetails1";
import { OpenSegment } from "./OpenSegment";
import { JourneyDirection } from "./JourneyDirection";
import { ProviderTattoo } from "./ProviderTattoo";
import { ServiceInfo } from "./ServiceInfo";
import { ClassInfo1 } from "./ClassInfo1";
import { AccommodationInfo } from "./AccommodationInfo";
import { CoachInfo } from "./CoachInfo";
import { ReservableStatus } from "./ReservableStatus";

/**
 * railInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RailInfo {
    /** companyInfo */
    companyInfo?: CompanyInfo;
    /** updatePermission */
    updatePermission?: UpdatePermission;
    /** tripDetails */
    tripDetails?: TripDetails1;
    /** openSegment */
    openSegment?: OpenSegment;
    /** journeyDirection */
    journeyDirection?: JourneyDirection;
    /** providerTattoo */
    providerTattoo?: ProviderTattoo;
    /** serviceInfo */
    serviceInfo?: ServiceInfo;
    /** classInfo */
    classInfo?: ClassInfo1;
    /** accommodationInfo */
    accommodationInfo?: AccommodationInfo;
    /** coachInfo */
    coachInfo?: CoachInfo;
    /** reservableStatus */
    reservableStatus?: ReservableStatus;
}
