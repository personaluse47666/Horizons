import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Car, Clock, MapPin, Menu, Phone, X, Star, ChevronDown, ChevronUp, Check, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './components/ui/dialog';
import { Label } from './components/ui/label';
import { Input } from './components/ui/input';
import { useToast } from './components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { DatePicker } from './components/ui/date-picker';
import { Checkbox } from './components/ui/checkbox';
import emailjs from 'emailjs-com';

const services = [
  {
    id: 1,
    name: "Interior Shampoo",
    description: "Deep Clean for Your Interior",
    pricing: {
      small: 200,
      medium: 225,
      large: 250
    },
    includes: {
      exterior: [
        "Hand Wash / Blow Dry",
        "Clean/Dress Tires"
      ],
      interior: [
        "Interior Blowout/Deep Thorough Vacuum",
        "Shampoo Seats, Carpets, Mats",
        "Meticulously Scrub/Condition Doors, Plastics, Dash, Cup Holders, Center Console",
        "Odor Elimination",
        "Door, Trunk Jambs",
        "Window Cleaning (Inside/Out)",
        "Excludes Headliner"
      ]
    },
    image: "/interior-shampoo-cover.jpeg"
  },
  {
    id: 2,
    name: "Full Detail",
    description: "Our Most Popular Service!",
    pricing: {
      small: 300,
      medium: 325,
      large: 350
    },
    includes: {
      exterior: [
        "Deep Clean Wheels/Tires",
        "Bug/Tar Removal",
        "Iron Decontamination",
        "Hand Wash, Clay Bar Treatment/Blow Dry",
        "Sealant/Carnauba Wax Application",
        "Tire/Black Trim Dressing"
      ],
      interior: [
        "Interior Blowout/Deep Thorough Vacuum",
        "Shampoo Seats, Carpets, Mats",
        "Meticulously Scrub/Condition Doors, Plastics, Dash, Cup Holders, Center Console",
        "Odor Elimination",
        "Door, Trunk Jambs",
        "Window Cleaning (Inside/Out)",
        "Excludes Headliner"
      ]
    },
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=2071&auto=format&fit=crop"
  }
];

const maintenancePrograms = [
  {
    id: 1,
    name: "Monthly Maintenance",
    description: "",
    price: "$120"
  },
  {
    id: 2,
    name: "Quarterly Maintenance",
    description: "",
    price: "$220"
  }
];

const maintenanceOptions = maintenancePrograms.map(program => {
  const price = parseInt(program.price.replace(/\D/g, ''), 10);
  return {
    id: 100 + program.id,
    name: program.name,
    isMaintenance: true,
    pricing: { small: price, medium: price, large: price }
  };
});

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

const reviews = [
  {
    id: 1,
    name: "Michael T.",
    stars: 5,
    review: "PLAN A Auto Spa did an amazing job on my SUV! They came right to my house and the car looked brand new. Highly recommend!"
  },
  {
    id: 2,
    name: "Sarah L.",
    stars: 5,
    review: "So convenient and professional! My car hasn't looked this clean since I bought it. Will definitely be booking monthly maintenance."
  },
  {
    id: 3,
    name: "James R.",
    stars: 5,
    review: "Best mobile detailing service in the area. On time, thorough, and great value for the price. 10/10!"
  },
  {
    id: 4,
    name: "Amanda K.",
    stars: 5,
    review: "I was skeptical at first but WOW. They transformed my car completely. The team was friendly and efficient. Booking again next month!"
  }
];

const faqs = [
  {
    id: 1,
    question: "Do you come to my location?",
    answer: "Yes. PLAN A Auto Spa is a mobile auto detailing service, meaning we come directly to your home, office, or preferred location for your convenience."
  },
  {
    id: 2,
    question: "How often should I detail my car?",
    answer: "Most vehicles benefit from a full detail every 3–6 months. Many customers choose our monthly maintenance service to keep their car consistently clean."
  },
  {
    id: 3,
    question: "How long does a full detail take?",
    answer: "A full detail typically takes 3–5 hours, depending on the vehicle's size and condition."
  },
  {
    id: 4,
    question: "Do you need water or electricity?",
    answer: "Our mobile setup is fully equipped, so we usually do not require water or electricity. However, access to them can sometimes help speed up the process."
  },
  {
    id: 5,
    question: "How do I book an appointment?",
    answer: "You can easily book by calling, texting, or filling out the booking form on our website. We'll confirm your appointment and come directly to your location."
  }
];

const beforeAfterImages = [
  {
    id: 1,
    before: "/before-1.jpeg",
    after: "/after-1.jpeg"
  },
  {
    id: 2,
    before: "/before-2.jpeg",
    after: "/after-2.jpeg"
  }
];

const workImages = [
  { id: 1, src: "/work-image-1.jpeg", alt: "Professional car detailing work" },
  { id: 2, src: "/work-image-2.jpeg", alt: "Interior detailing results" },
  { id: 3, src: "/work-image-3.jpeg", alt: "Exterior wash and wax" },
  { id: 4, src: "/work-image-4.jpeg", alt: "Premium car care service" },
  { id: 5, src: "/work-image-5.jpeg", alt: "Mobile detailing excellence" },
  { id: 6, src: "/work-image-6.jpeg", alt: "Complete vehicle transformation" },
  { id: 7, src: "/work-image-7.jpeg", alt: "Professional auto spa results" }
];

// Function to generate Google Calendar event link
function getGoogleCalendarUrl({ service, date, time, name, address, vehicleInfo, specialRequests }) {
  if (!date || !time) return '';
  // Combine date and time, and convert to UTC
  const start = new Date(date);
  const [hour, minute, ampm] = time.match(/(\d+):(\d+)\s*(AM|PM)/i).slice(1);
  let h = parseInt(hour, 10);
  if (ampm.toUpperCase() === "PM" && h !== 12) h += 12;
  if (ampm.toUpperCase() === "AM" && h === 12) h = 0;
  start.setHours(h, parseInt(minute, 10), 0, 0);

  // Assume 1 hour duration
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  // Format as YYYYMMDDTHHmmssZ (UTC)
  const format = d => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${service} - Car Detailing for ${name}`,
    dates: `${format(start)}/${format(end)}`,
    details: `Service: ${service}\nName: ${name}\nAddress: ${address}\nVehicle: ${vehicleInfo}\nSpecial Requests: ${specialRequests || ''}`,
    location: address
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Before/After Slider Component
function BeforeAfterSlider({ beforeImage, afterImage }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    
    setSliderPosition(Math.min(Math.max(percentage, 0), 100));
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      handleMove(e.clientX);
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove, { passive: false });
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleMouseUp);
      document.body.style.cursor = 'ew-resize';
    } else {
      document.body.style.cursor = '';
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleMouseUp);
      document.body.style.cursor = '';
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] md:h-[550px] overflow-hidden rounded-xl shadow-2xl cursor-ew-resize select-none group"
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* After Image (Base) */}
      <div className="absolute inset-0">
        <img
          src={afterImage}
          alt="After detailing"
          className="w-full h-full object-cover"
          draggable="false"
        />
      </div>
      
      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ 
          width: `${sliderPosition}%`,
          boxShadow: '2px 0 8px rgba(0, 0, 0, 0.3)'
        }}
      >
        <img
          src={beforeImage}
          alt="Before detailing"
          className="absolute inset-0 object-cover"
          style={{ 
            width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
            height: '100%'
          }}
          draggable="false"
        />
      </div>
      
      {/* Slider Line and Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white"
        style={{ 
          left: `${sliderPosition}%`, 
          transform: 'translateX(-50%)',
          boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Compact Handle */}
        <div 
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
            isDragging ? 'scale-110' : isHovering ? 'scale-105' : 'scale-100'
          }`}
        >
          <div className="relative">
            {/* Handle container - smaller size */}
            <div className="relative w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-gray-200">
              {/* Arrows */}
              <div className="relative flex items-center gap-0.5">
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Simple Labels */}
      <div className="absolute top-6 left-6 bg-white/90 text-gray-800 px-3 py-1.5 rounded-md shadow-lg text-sm font-semibold backdrop-blur-sm">
        BEFORE
      </div>
      
      <div className="absolute top-6 right-6 bg-white/90 text-gray-800 px-3 py-1.5 rounded-md shadow-lg text-sm font-semibold backdrop-blur-sm">
        AFTER
      </div>
      
      {/* Instruction hint - shows when at middle position */}
      {sliderPosition === 50 && !isDragging && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse backdrop-blur-sm">
          ← Drag to compare →
        </div>
      )}
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [vehicleSize, setVehicleSize] = useState("");
  const [bookingStep, setBookingStep] = useState("service");

  useEffect(() => {
    if (bookingOpen) setBookingStep("service");
  }, [bookingOpen]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    vehicleInfo: "",
    specialRequests: ""
  });
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookNow = (service) => {
    setSelectedService(service);
    setBookingOpen(true);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !vehicleSize || !formData.name || !formData.phone || !formData.address || !agreeToTerms) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields and agree to terms.",
        variant: "destructive"
      });
      return;
    }

    // Generate Google Calendar event link
    const google_calendar_link = getGoogleCalendarUrl({
      service: selectedService?.name,
      date: selectedDate,
      time: selectedTime,
      name: formData.name,
      address: formData.address,
      vehicleInfo: formData.vehicleInfo,
      specialRequests: formData.specialRequests
    });

    // Prepare booking details for EmailJS
    const booking = {
      service: selectedService?.name,
      date: selectedDate?.toLocaleDateString(),
      time: selectedTime,
      vehicleSize,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      vehicleInfo: formData.vehicleInfo,
      specialRequests: formData.specialRequests,
      google_calendar_link // Add the calendar link to the email
    };
    booking.title = `New Booking: ${booking.service}`;
    booking.package = booking.service;
    booking.user_name = booking.name;
    booking.car_model = booking.vehicleInfo;
    booking.car_number = "";
    booking.contact_number = booking.phone;
    booking.booking_date = booking.date;
    booking.time_slot = booking.time;
    booking.message = [
      `Service: ${booking.service}`,
      `Date: ${booking.date}`,
      `Time: ${booking.time}`,
      `Vehicle Size: ${booking.vehicleSize}`,
      `Name: ${booking.name}`,
      `Email: ${booking.email}`,
      `Phone: ${booking.phone}`,
      `Address: ${booking.address}`,
      `Vehicle Info: ${booking.vehicleInfo}`,
      `Special Requests: ${booking.specialRequests}`,
      `Add to Google Calendar: ${google_calendar_link}`
    ].join('\n');

    // Send email via EmailJS
    emailjs.send(
      'service_9k9geg9',      // Provided EmailJS service ID
      'template_5sz9g18',     // Provided EmailJS template ID
      booking,                // The object with booking details
      'ByM1yA9kYVJ9l_neP'     // Provided EmailJS public key
    ).then((result) => {
      toast({
        title: "Booking Confirmed!",
        description: "Your booking has been emailed to the owner.",
      });
    }, (error) => {
      toast({
        title: "Email Failed",
        description: "There was an error sending your booking. Please try again.",
        variant: "destructive"
      });
    });

    // Save to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    localStorage.setItem('bookings', JSON.stringify([...existingBookings, booking]));
    
    // Reset form
    setBookingOpen(false);
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTime("");
    setVehicleSize("");
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      vehicleInfo: "",
      specialRequests: ""
    });
    setAgreeToTerms(false);
  };

  const calculatePrice = () => {
    if (!selectedService || !vehicleSize) return null;
    return selectedService.pricing[vehicleSize];
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-primary/95 backdrop-blur text-white shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/image.png" 
              alt="Plan A Auto Spa Logo" 
              className="h-12 mr-3"
            />
            <div>
              <h1 className="text-xl font-bold">PLAN A AUTO SPA</h1>
              <p className="text-sm">MOBILE DETAILING</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="hover:text-blue-200 transition-colors">Services</a>
            <a href="#gallery" className="hover:text-blue-200 transition-colors">Our Work</a>
            <a href="#maintenance" className="hover:text-blue-200 transition-colors">Maintenance</a>
            <a href="#about" className="hover:text-blue-200 transition-colors">About Us</a>
            <a href="#contact" className="hover:text-blue-200 transition-colors">Contact</a>
            <a href="tel:6262246127" className="hidden lg:flex items-center font-semibold hover:text-blue-200 transition-colors">
              <Phone className="h-4 w-4 mr-2" />(626) 224-6127
            </a>
            <Button onClick={() => setBookingOpen(true)} className="bg-yellow-400 text-primary font-bold hover:bg-yellow-300 shadow-md">
              Book Now
            </Button>
          </nav>
          
          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </header>
      
      {/* Mobile Menu */}
      <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <DialogContent className="sm:max-w-md p-0 h-full sm:h-auto">
          <div className="bg-primary text-white p-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">Menu</h2>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-6 w-6" />
            </Button>
          </div>
          <div className="p-6 flex flex-col space-y-4">
            <a 
              href="#services" 
              className="text-lg py-2 border-b border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#gallery" 
              className="text-lg py-2 border-b border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Our Work
            </a>
            <a 
              href="#maintenance" 
              className="text-lg py-2 border-b border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Maintenance
            </a>
            <a 
              href="#about" 
              className="text-lg py-2 border-b border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </a>
            <a 
              href="#contact" 
              className="text-lg py-2 border-b border-gray-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <Button 
              className="mt-4 w-full" 
              onClick={() => {
                setMobileMenuOpen(false);
                setBookingOpen(true);
              }}
            >
              Book Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop"
            alt="Car being detailed"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061a3d] via-[#0a2a5e]/90 to-[#0a2a5e]/40"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </span>
              <span>5-star rated mobile detailing</span>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Professional Mobile Car Detailing in Azusa &amp; the San Gabriel Valley
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Premium detailing services at your home or office.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button
                size="lg"
                className="bg-yellow-400 text-primary font-bold hover:bg-yellow-300 shadow-lg h-12 px-8"
                onClick={() => setBookingOpen(true)}
              >
                Book Your Detail <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <a href="tel:6262246127">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full bg-transparent text-white border-white/60 hover:bg-white/10 hover:text-white h-12 px-8"
                >
                  <Phone className="h-5 w-5 mr-2" /> Call (626) 224-6127
                </Button>
              </a>
            </motion.div>
            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <span className="flex items-center"><MapPin className="h-4 w-4 mr-1.5 text-yellow-400" />We come to you</span>
              <span className="flex items-center"><ShieldCheck className="h-4 w-4 mr-1.5 text-yellow-400" />Satisfaction guaranteed</span>
              <span className="flex items-center"><Clock className="h-4 w-4 mr-1.5 text-yellow-400" />Open 7 days a week</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Detailing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our range of professional detailing packages designed to keep your vehicle looking its best.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service) => (
              <motion.div
                key={service.id}
                className={`service-card relative bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col ${service.id === 2 ? 'ring-2 ring-yellow-400' : 'border border-gray-100'}`}
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  {service.id === 2 && (
                    <span className="absolute top-4 right-4 inline-flex items-center bg-yellow-400 text-primary text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full shadow">
                      <Sparkles className="h-3.5 w-3.5 mr-1" /> Most Popular
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-primary mb-1">{service.name}</h3>
                  <p className="text-gray-500 mb-5">{service.description}</p>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {[['Small', service.pricing.small], ['Medium', service.pricing.medium], ['Large', service.pricing.large]].map(([size, price]) => (
                      <div key={size} className="text-center rounded-xl bg-blue-50 py-3">
                        <p className="text-2xl font-extrabold text-primary">${price}</p>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{size}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6 space-y-4">
                    {service.includes.exterior && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Exterior</p>
                        <ul className="space-y-1.5">
                          {service.includes.exterior.map((item, index) => (
                            <li key={index} className="flex items-start text-gray-700">
                              <Check className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.includes.interior && (
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Interior</p>
                        <ul className="space-y-1.5">
                          {service.includes.interior.map((item, index) => (
                            <li key={index} className="flex items-start text-gray-700">
                              <Check className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  
                  {service.note && (
                    <p className="text-yellow-600 italic mb-4">{service.note}</p>
                  )}
                  
                  <Button
                    className="w-full h-12 text-base mt-auto"
                    onClick={() => handleBookNow(service)}
                  >
                    Book This Package
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Before & After Gallery */}
      <section id="gallery" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                See The Transformation
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-2">
                Drag the slider to reveal the incredible difference our detailing makes
              </p>
              <p className="text-primary font-semibold text-sm">
                ← Slide left and right to compare →
              </p>
            </motion.div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {beforeAfterImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <BeforeAfterSlider 
                  beforeImage={image.before}
                  afterImage={image.after}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Work Portfolio */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Recent Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Take a look at some of our recent work. Quality results that speak for themselves.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 max-w-7xl mx-auto">
            {workImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ${index === 0 && workImages.length % 2 === 1 ? 'col-span-2' : ''}`}
              >
                <div className={`${index === 0 && workImages.length % 2 === 1 ? 'aspect-[2/1]' : 'aspect-square'} overflow-hidden bg-gray-200`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Maintenance Programs */}
      <section id="maintenance" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Maintenance Programs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Keep your ride looking fresh with our regular maintenance programs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {maintenancePrograms.map((program) => (
              <div key={program.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-1">{program.name}</h4>
                {program.description && (
                  <p className="text-gray-600 mb-2">{program.description}</p>
                )}
                <p className="text-4xl font-extrabold text-gray-900 my-4">{program.price}</p>
                <Button
                  className="w-full mt-auto"
                  onClick={() => handleBookNow(maintenanceOptions.find(option => option.id === 100 + program.id))}
                >
                  Sign Up
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">About Plan A Auto Spa</h2>
              <p className="text-gray-600">
                Your trusted partner for premium mobile car detailing services.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="checkmark text-xl">✓</span>
                    <span>We come to your location - home or office</span>
                  </li>
                  <li className="flex items-start">
                    <span className="checkmark text-xl">✓</span>
                    <span>Professional-grade products and equipment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="checkmark text-xl">✓</span>
                    <span>Experienced and detail-oriented technicians</span>
                  </li>
                  <li className="flex items-start">
                    <span className="checkmark text-xl">✓</span>
                    <span>Flexible scheduling to fit your busy life</span>
                  </li>
                  <li className="flex items-start">
                    <span className="checkmark text-xl">✓</span>
                    <span>Satisfaction guaranteed on every service</span>
                  </li>
                </ul>
              </div>
              
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/image.png"
                  alt="Mobile car detailing service"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Reviews Section */}
      <section id="reviews" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                className="bg-white rounded-lg shadow-lg p-6 border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: review.id * 0.1 }}
              >
                <div className="flex items-center mb-3">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{review.review}</p>
                <p className="font-bold text-primary">{review.name}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://share.google/W4xxoJTod11JOjV57"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Star className="h-5 w-5 mr-2 fill-white" />
                Leave Us a Google Review
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600">
                Got questions? We've got answers!
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <button
                    className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  >
                    <h3 className="text-lg font-bold text-primary pr-4">{faq.question}</h3>
                    {expandedFaq === faq.id ? (
                      <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-primary flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === faq.id && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                size="lg"
                onClick={() => setBookingOpen(true)}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">Contact Us</h2>
              <p className="text-gray-600">
                Have questions? Get in touch with our team.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-4">Reach Out</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <Phone className="h-5 w-5 text-primary mr-3 mt-0.5" />
                        <div>
                          <p className="font-semibold">Phone</p>
                          <p className="text-gray-600">(626) 224-6127</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <MapPin className="h-5 w-5 text-primary mr-3 mt-0.5" />
                        <div>
                          <p className="font-semibold">Service Area</p>
                          <p className="text-gray-600">Azusa, Glendora, San Dimas, Arcadia, Covina, Diamond Bar, Ontario, Pasadena, West Covina</p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <Clock className="h-5 w-5 text-primary mr-3 mt-0.5" />
                        <div>
                          <p className="font-semibold">Hours</p>
                          <p className="text-gray-600">Monday - Saturday: 7 AM - 6 PM</p>
                          <p className="text-gray-600">Sunday: 8 AM - 6 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-primary mb-4">Quick Message</h3>
                    <form className="space-y-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Your name" />
                      </div>

                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Your email" />
                      </div>

                      <div>
                        <Label htmlFor="message">Message</Label>
                        <textarea
                          id="message"
                          className="w-full min-h-[100px] p-2 border border-gray-300 rounded-md"
                          placeholder="How can we help you?"
                        ></textarea>
                      </div>

                      <Button className="w-full">Send Message</Button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-primary text-white py-8 pb-24 md:pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <img 
                src="/image.png" 
                alt="Plan A Auto Spa Logo" 
                className="h-10 mr-3"
              />
              <div>
                <h3 className="font-bold">PLAN A AUTO SPA</h3>
                <p className="text-sm">MOBILE DETAILING</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm mb-2">© 2023 Plan A Auto Spa. All rights reserved.</p>
              <div className="flex space-x-4 justify-center md:justify-end">
                <a href="/privacy-policy" className="hover:text-blue-200 transition-colors">Privacy Policy</a>
                <a href="/terms-of-service" className="hover:text-blue-200 transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-gray-200 p-3 flex gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <a href="tel:6262246127" className="flex-1">
          <Button variant="outline" className="w-full h-12 border-primary text-primary">
            <Phone className="h-4 w-4 mr-2" /> Call
          </Button>
        </a>
        <Button className="flex-1 h-12 bg-yellow-400 text-primary font-bold hover:bg-yellow-300" onClick={() => setBookingOpen(true)}>
          Book Now
        </Button>
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 max-h-[92vh] overflow-y-auto rounded-2xl">
          <DialogHeader className="bg-primary text-white p-6">
            <DialogTitle className="text-2xl font-bold">Book Your Detailing Service</DialogTitle>
            <DialogDescription className="text-blue-100">
              Fill out the form below to schedule your appointment.
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-6">
            <form onSubmit={handleSubmitBooking}>
              <Tabs value={bookingStep} onValueChange={setBookingStep} className="mb-6">
                <TabsList className="grid grid-cols-3 mb-6 h-auto bg-transparent p-0 gap-2">
                  {[['service', 'Service'], ['details', 'Details'], ['confirm', 'Confirm']].map(([value, label], i) => {
                    const stepIndex = ['service', 'details', 'confirm'].indexOf(bookingStep);
                    const done = i < stepIndex;
                    return (
                      <TabsTrigger
                        key={value}
                        value={value}
                        disabled={i > stepIndex}
                        className="flex-col gap-1.5 p-0 bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none disabled:opacity-100"
                      >
                        <span className={`h-1.5 w-full rounded-full ${i <= stepIndex ? 'bg-primary' : 'bg-gray-200'}`}></span>
                        <span className={`flex items-center text-sm font-semibold ${i <= stepIndex ? 'text-primary' : 'text-gray-400'}`}>
                          {done ? <Check className="h-4 w-4 mr-1" /> : <span className="mr-1">{i + 1}.</span>}
                          {label}
                        </span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                <TabsContent value="service" className="space-y-5 focus-visible:ring-0 focus-visible:ring-offset-0">
                  <div>
                    <Label className="block mb-2">Choose your package</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map(service => {
                        const active = selectedService?.id === service.id;
                        return (
                          <button
                            type="button"
                            key={service.id}
                            onClick={() => setSelectedService(service)}
                            className={`relative text-left rounded-xl border-2 p-4 transition-all ${active ? 'border-primary bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                          >
                            {active && <Check className="absolute top-3 right-3 h-5 w-5 text-primary" />}
                            <p className="font-bold text-primary">{service.name}</p>
                            <p className="text-sm text-gray-500">From ${service.pricing.small}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <Label className="block mb-2">Or a maintenance program</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {maintenanceOptions.map(option => {
                        const active = selectedService?.id === option.id;
                        return (
                          <button
                            type="button"
                            key={option.id}
                            onClick={() => setSelectedService(option)}
                            className={`relative text-left rounded-xl border-2 p-4 transition-all ${active ? 'border-primary bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                          >
                            {active && <Check className="absolute top-3 right-3 h-5 w-5 text-primary" />}
                            <p className="font-bold text-primary flex items-center"><Calendar className="h-4 w-4 mr-1.5" />{option.name}</p>
                            <p className="text-sm text-gray-500">${option.pricing.small} · any vehicle size</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <Label className="block mb-2">Vehicle size</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {[['small', 'Small', 'Sedan, Coupe'], ['medium', 'Medium', 'SUV, Crossover'], ['large', 'Large', 'Truck, Large SUV']].map(([value, label, hint]) => {
                        const active = vehicleSize === value;
                        return (
                          <button
                            type="button"
                            key={value}
                            onClick={() => setVehicleSize(value)}
                            className={`text-center rounded-xl border-2 p-3 transition-all ${active ? 'border-primary bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                          >
                            <Car className={`mx-auto mb-1 ${value === 'small' ? 'h-5 w-5' : value === 'medium' ? 'h-6 w-6' : 'h-7 w-7'} ${active ? 'text-primary' : 'text-gray-400'}`} />
                            <p className="font-bold text-sm text-gray-900">{label}</p>
                            <p className="text-xs text-gray-500 leading-tight">{hint}</p>
                            {selectedService && (
                              <p className="text-sm font-bold text-primary mt-1">${selectedService.pricing[value]}</p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="text-gray-600">
                      {selectedService && vehicleSize ? (
                        <>Total: <span className="text-2xl font-extrabold text-primary">${calculatePrice()}</span></>
                      ) : (
                        <span className="text-sm">Pick a package and size to continue</span>
                      )}
                    </p>
                    <Button type="button" disabled={!selectedService || !vehicleSize} onClick={() => setBookingStep("details")}>
                      Next <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="details" className="space-y-4 focus-visible:ring-0 focus-visible:ring-offset-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="booking-date">Select Date</Label>
                      <DatePicker 
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="booking-time">Select Time</Label>
                      <Select 
                        value={selectedTime} 
                        onValueChange={setSelectedTime}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map(time => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        name="email" 
                        type="email" 
                        value={formData.email} 
                        onChange={handleInputChange} 
                        placeholder="Your email"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleInputChange} 
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Service Address</Label>
                    <Input 
                      id="address" 
                      name="address" 
                      value={formData.address} 
                      onChange={handleInputChange} 
                      placeholder="Where should we meet you?"
                    />
                  </div>
                  
                  <div className="flex justify-between">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => setBookingStep("service")}
                    >
                      Back
                    </Button>
                    <Button
                      type="button"
                      disabled={!selectedDate || !selectedTime || !formData.name || !formData.phone || !formData.address}
                      onClick={() => setBookingStep("confirm")}
                    >
                      Next <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="confirm" className="space-y-4 focus-visible:ring-0 focus-visible:ring-offset-0">
                  <div>
                    <Label htmlFor="vehicle-info">Vehicle Information</Label>
                    <Input 
                      id="vehicle-info" 
                      name="vehicleInfo" 
                      value={formData.vehicleInfo} 
                      onChange={handleInputChange} 
                      placeholder="Year, Make, Model, Color"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="special-requests">Special Requests</Label>
                    <textarea 
                      id="special-requests" 
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      className="w-full min-h-[100px] p-2 border border-gray-300 rounded-md"
                      placeholder="Any special instructions or requests?"
                    ></textarea>
                  </div>
                  
                  {selectedService && vehicleSize && selectedDate && selectedTime && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                      <h4 className="font-bold text-primary mb-3">Booking Summary</h4>
                      <div className="grid grid-cols-2 gap-y-2 text-sm">
                        <span className="text-gray-500">Service</span><span className="font-semibold text-right">{selectedService.name}</span>
                        <span className="text-gray-500">Vehicle size</span><span className="font-semibold text-right">{vehicleSize.charAt(0).toUpperCase() + vehicleSize.slice(1)}</span>
                        <span className="text-gray-500">Date</span><span className="font-semibold text-right">{selectedDate?.toLocaleDateString()}</span>
                        <span className="text-gray-500">Time</span><span className="font-semibold text-right">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between items-center border-t border-blue-200 mt-3 pt-3">
                        <span className="font-semibold">Total</span>
                        <span className="text-2xl font-extrabold text-primary">${calculatePrice()}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-start space-x-2 mt-4">
                    <Checkbox 
                      id="terms" 
                      checked={agreeToTerms}
                      onCheckedChange={setAgreeToTerms}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="underline text-primary">Terms of Service</a> and understand that cancellations must be made at least 24 hours in advance.
                    </label>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => setBookingStep("details")}
                    >
                      Back
                    </Button>
                    <Button type="submit">
                      Confirm Booking
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
