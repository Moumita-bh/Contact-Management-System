import { useState } from "react"
import { Users } from "lucide-react"
import ContactForm from "./components/ContactForm"
import ContactList from "./components/ContactList"

export default function App() {
  const [contacts, setContacts] = useState([]);
  return (
     <div className="p-8 max-w-[1440px] mx-auto grid grid-cols-2 gap-[70px]">
      
      {/* LEFT: Contact Form */}
      <div className="col-span-1 space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-10 h-10 text-indigo-600" />
          <h1 className="text-[32px] font-bold text-[#00277a]">
            Contact Management
          </h1>
        </div>

        <ContactForm setContacts={setContacts} contacts={contacts} />
      </div>

      {/* RIGHT: Contact List */}
      <div className="col-span-1">
        <ContactList setContacts={setContacts} contacts={contacts} />
      </div>

    </div>
   )
}    
      
    
   
 



