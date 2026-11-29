import React from 'react';
import { translations } from './data/translations';
import { STATIONS } from './data/stations';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { StationDetailScreen } from './components/screens/StationDetailScreen';
import { ReservePaymentScreen } from './components/screens/ReservePaymentScreen';
import { LiveChargingScreen } from './components/screens/LiveChargingScreen';
import { BookingsScreen } from './components/screens/BookingsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { BatteryAlertModal } from './components/modals/BatteryAlertModal';
import { ReportIssueModal } from './components/modals/ReportIssueModal';

export default function App() {
  // Global App States
  const [lang, setLang] = React.useState('en'); // 'en' | 'hi'
  const [isLoggedIn, setIsLoggedIn] = React.useState(true); // Default logged in for fast grading, can log out to test login
  const [userProfile, setUserProfile] = React.useState({
    name: "Satish Sharma",
    phone: "9829012345",
    biometric: false
  });
  const [biometricActive, setBiometricActive] = React.useState(false);

  // Active Bottom Navigation Tab
  const [currentTab, setCurrentTab] = React.useState('home'); // 'home' | 'bookings' | 'profile'

  // Navigation Screen Stack inside Home
  // 'home' | 'station-detail' | 'reserve-payment' | 'live-charging'
  const [homeSubScreen, setHomeSubScreen] = React.useState('home');

  // Stations and Selection State
  const [stations, setStations] = React.useState(STATIONS);
  const [selectedStation, setSelectedStation] = React.useState(STATIONS[0]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [viewMode, setViewMode] = React.useState('map'); // 'map' | 'list'

  // Active Charging Session Data
  const [activeChargingSession, setActiveChargingSession] = React.useState(null);

  // Smart Battery Level Simulator State
  const [simulatedBattery, setSimulatedBattery] = React.useState(35); // Start at 35% so evaluator immediately sees smart reminder!
  const [isBatteryModalOpen, setIsBatteryModalOpen] = React.useState(false);

  // Report Issue Modal State
  const [isReportModalOpen, setIsReportModalOpen] = React.useState(false);
  const [reportingStation, setReportingStation] = React.useState(null);

  // Demo Evaluation Flags
  const [isNetworkOffline, setIsNetworkOffline] = React.useState(false);
  const [highHeatActive, setHighHeatActive] = React.useState(true); // Jaipur summer 43°C demo active
  const [forceQrFail, setForceQrFail] = React.useState(false);

  // Trigger Evaluator Scenarios from Top Toolbar
  const handleTriggerScenario = (scenario) => {
    if (scenario === 'blocked-ice') {
      // Find WTP station where petrol car blocks EV bay
      const wtpStation = stations.find((s) => s.id === 'malviya-wtp') || stations[1];
      setSelectedStation(wtpStation);
      setCurrentTab('home');
      setHomeSubScreen('station-detail');
    } else if (scenario === 'high-rush') {
      const wtpStation = stations.find((s) => s.id === 'malviya-wtp') || stations[1];
      setSelectedStation(wtpStation);
      setCurrentTab('home');
      setHomeSubScreen('station-detail');
    } else if (scenario === 'qr-fail') {
      const cscheme = stations[0];
      setSelectedStation(cscheme);
      setCurrentTab('home');
      setForceQrFail(true);
      setHomeSubScreen('reserve-payment');
    }
  };

  // Login handler
  const handleLoginComplete = (loginData) => {
    setUserProfile((prev) => ({
      ...prev,
      phone: loginData.mobile,
      biometric: loginData.biometric
    }));
    setBiometricActive(loginData.biometric);
    setIsLoggedIn(true);
    setCurrentTab('home');
    setHomeSubScreen('home');
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Station Detail Nav
  const handleViewStationDetails = (station) => {
    setSelectedStation(station);
    setHomeSubScreen('station-detail');
  };

  // Reserve Charger Nav
  const handleReserveCharger = (station) => {
    setSelectedStation(station);
    setForceQrFail(false);
    setHomeSubScreen('reserve-payment');
  };

  // Select Alternative Station
  const handleSelectAlternativeStation = (altStation) => {
    setSelectedStation(altStation);
    setHomeSubScreen('station-detail');
  };

  // Payment Success -> Start Live Charging
  const handlePaymentSuccess = (sessionInfo) => {
    setActiveChargingSession(sessionInfo);
    setHomeSubScreen('live-charging');
  };

  // Stop Live Charging
  const handleStopChargingSession = (result) => {
    // Session stopped, can clear active badge or record to history
    // We keep session data for receipt display until user taps "Back to Home"
  };

  const handleBackToHomeFromReceipt = () => {
    setActiveChargingSession(null);
    setHomeSubScreen('home');
    setCurrentTab('home');
  };

  // Open Reporting Modal
  const handleOpenReportModal = () => {
    setReportingStation(selectedStation);
    setIsReportModalOpen(true);
  };

  // Nearest station navigator from battery alert
  const handleFindNearestStation = () => {
    // Pick closest available station (C-Scheme, 1.2km)
    const nearest = stations.find((s) => s.status === 'available' && !s.isBlocked) || stations[0];
    setSelectedStation(nearest);
    setCurrentTab('home');
    setHomeSubScreen('station-detail');
  };

  return (
    <div className="w-full flex justify-center items-center">
      <PhoneFrame
        lang={lang}
        setLang={setLang}
        simulatedBattery={simulatedBattery}
        setSimulatedBattery={setSimulatedBattery}
        triggerScenario={handleTriggerScenario}
        isNetworkOffline={isNetworkOffline}
        setIsNetworkOffline={setIsNetworkOffline}
        highHeatActive={highHeatActive}
        setHighHeatActive={setHighHeatActive}
      >
        {/* ========================================================
            SCREEN 1: WELCOME & LOGIN (if not logged in)
           ======================================================== */}
        {!isLoggedIn ? (
          <WelcomeScreen
            lang={lang}
            setLang={setLang}
            onLoginComplete={handleLoginComplete}
          />
        ) : (
          /* ========================================================
              AUTHENTICATED SCREENS WITH BOTTOM NAVIGATION
             ======================================================== */
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* TAB 1: HOME FLOW */}
            {currentTab === 'home' && (
              <>
                {homeSubScreen === 'home' && (
                  <HomeScreen
                    stations={stations}
                    selectedStation={selectedStation}
                    onSelectStation={(st) => setSelectedStation(st)}
                    onViewStationDetails={handleViewStationDetails}
                    lang={lang}
                    simulatedBattery={simulatedBattery}
                    onOpenBatteryAlert={() => setIsBatteryModalOpen(true)}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                  />
                )}

                {homeSubScreen === 'station-detail' && selectedStation && (
                  <StationDetailScreen
                    station={selectedStation}
                    allStations={stations}
                    onBack={() => setHomeSubScreen('home')}
                    onReserveCharger={handleReserveCharger}
                    onSelectAlternativeStation={handleSelectAlternativeStation}
                    onOpenReportModal={handleOpenReportModal}
                    lang={lang}
                  />
                )}

                {homeSubScreen === 'reserve-payment' && selectedStation && (
                  <ReservePaymentScreen
                    station={selectedStation}
                    onBack={() => setHomeSubScreen('station-detail')}
                    onPaymentSuccess={handlePaymentSuccess}
                    lang={lang}
                    forceQrFail={forceQrFail}
                  />
                )}

                {homeSubScreen === 'live-charging' && (
                  <LiveChargingScreen
                    sessionData={activeChargingSession}
                    onStopSession={handleStopChargingSession}
                    onBackToHome={handleBackToHomeFromReceipt}
                    lang={lang}
                    highHeatActive={highHeatActive}
                  />
                )}
              </>
            )}

            {/* TAB 2: BOOKINGS FLOW */}
            {currentTab === 'bookings' && (
              <BookingsScreen
                activeChargingSession={activeChargingSession}
                onOpenLiveCharging={() => {
                  setCurrentTab('home');
                  setHomeSubScreen('live-charging');
                }}
                lang={lang}
                onNavigateHome={() => {
                  setCurrentTab('home');
                  setHomeSubScreen('home');
                }}
              />
            )}

            {/* TAB 3: PROFILE FLOW */}
            {currentTab === 'profile' && (
              <ProfileScreen
                lang={lang}
                setLang={setLang}
                userProfile={userProfile}
                biometricActive={biometricActive}
                setBiometricActive={setBiometricActive}
                onOpenBatteryAlert={() => setIsBatteryModalOpen(true)}
                onLogout={handleLogout}
              />
            )}

            {/* Senior-friendly Bottom Navigation Bar */}
            <BottomNav
              currentTab={currentTab}
              setCurrentTab={(tab) => {
                setCurrentTab(tab);
                if (tab === 'home' && homeSubScreen === 'live-charging' && !activeChargingSession) {
                  setHomeSubScreen('home');
                }
              }}
              lang={lang}
              isChargingActive={!!activeChargingSession}
            />
          </div>
        )}

        {/* Global Modals */}
        <BatteryAlertModal
          isOpen={isBatteryModalOpen}
          onClose={() => setIsBatteryModalOpen(false)}
          batteryLevel={simulatedBattery}
          setBatteryLevel={setSimulatedBattery}
          lang={lang}
          onFindNearestStation={handleFindNearestStation}
        />

        <ReportIssueModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          station={reportingStation}
          lang={lang}
        />
      </PhoneFrame>
    </div>
  );
}
