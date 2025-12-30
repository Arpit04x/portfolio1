const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');

// MongoDB Schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  },
  read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create or get MongoDB model
let ContactModel;
try {
  ContactModel = mongoose.model('Contact');
} catch (e) {
  ContactModel = mongoose.model('Contact', contactSchema);
}

// JSON Storage fallback
const contactsFilePath = path.join(__dirname, '../data/contacts.json');

class Contact {
  constructor(data) {
    this._id = null;
    this.name = data.name;
    this.email = data.email;
    this.message = data.message;
    this.ipAddress = data.ipAddress;
    this.userAgent = data.userAgent;
    this.read = false;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  async save() {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      // Use MongoDB
      const contact = new ContactModel({
        name: this.name,
        email: this.email,
        message: this.message,
        ipAddress: this.ipAddress,
        userAgent: this.userAgent,
        read: this.read
      });
      const saved = await contact.save();
      this._id = saved._id;
      this.createdAt = saved.createdAt;
      this.updatedAt = saved.updatedAt;
      return this;
    } else {
      // Use JSON file storage
      this._id = `contact-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      let contacts = [];
      try {
        const data = await fs.readFile(contactsFilePath, 'utf8');
        contacts = JSON.parse(data);
      } catch (error) {
        // File doesn't exist, create directory
        await fs.mkdir(path.dirname(contactsFilePath), { recursive: true });
      }

      contacts.push(this);
      await fs.writeFile(contactsFilePath, JSON.stringify(contacts, null, 2));
      return this;
    }
  }

  static async find(query = {}) {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      return await ContactModel.find(query).sort({ createdAt: -1 });
    } else {
      // Use JSON file storage
      try {
        const data = await fs.readFile(contactsFilePath, 'utf8');
        let contacts = JSON.parse(data);
        
        // Simple query filtering
        if (query._id) {
          contacts = contacts.filter(c => c._id === query._id || c.id === query._id);
        }
        
        return contacts;
      } catch (error) {
        if (error.code === 'ENOENT') {
          return [];
        }
        throw error;
      }
    }
  }

  static async findById(id) {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      return await ContactModel.findById(id);
    } else {
      // Use JSON file storage
      const contacts = await this.find();
      return contacts.find(c => c._id === id || c.id === id);
    }
  }
}

module.exports = Contact;
