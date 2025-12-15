import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import api from '../../services/api'; // Use existing API service
import { toast } from 'react-toastify'; // Use toast for notifications

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await api.post('/contact', formData);
            if (res.data.success) {
                toast.success('Message sent! We will get back to you soon.');
                setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 transition-colors duration-300 min-h-screen">
            {/* Header / Hero */}
            <div className="relative isolate px-6 pt-14 lg:px-8 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 pb-12">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">Get in touch</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Have questions about AgriConnect? We're here to help farmers, buyers, and partners grow together.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 pb-24 pt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                    {/* Contact Info Side */}
                    <div className="space-y-8 lg:sticky lg:top-24">
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10">
                            <h3 className="text-2xl font-bold leading-7 text-gray-900 dark:text-white mb-6">Contact Information</h3>

                            <dl className="mt-4 space-y-6">
                                <div className="flex gap-x-4">
                                    <dt><div className="rounded-lg bg-green-600 p-2"><FaMapMarkerAlt className="h-5 w-5 text-white" /></div></dt>
                                    <dd className="text-gray-600 dark:text-gray-300">
                                        <strong>AgriConnect HQ</strong><br />
                                        123 Green Valley Road,<br />
                                        Agri Tech Park, Punjab 144411
                                    </dd>
                                </div>
                                <div className="flex gap-x-4">
                                    <dt><div className="rounded-lg bg-green-600 p-2"><FaPhone className="h-5 w-5 text-white" /></div></dt>
                                    <dd><a className="hover:text-green-600 dark:hover:text-green-400 text-gray-600 dark:text-gray-300" href="tel:+911234567890">+91 123-456-7890</a></dd>
                                </div>
                                <div className="flex gap-x-4">
                                    <dt><div className="rounded-lg bg-green-600 p-2"><FaEnvelope className="h-5 w-5 text-white" /></div></dt>
                                    <dd><a className="hover:text-green-600 dark:hover:text-green-400 text-gray-600 dark:text-gray-300" href="mailto:support@agriconnect.com">support@agriconnect.com</a></dd>
                                </div>
                            </dl>
                        </div>

                        {/* Map Placeholder or Embedded Map could go here */}
                        {/* <div className="aspect-video w-full rounded-2xl bg-gray-100 dark:bg-gray-800 object-cover flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
                            (Map Integration Placeholder)
                        </div> */}
                    </div>

                    {/* Form Side */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl ring-1 ring-gray-900/10 dark:ring-white/10">
                        <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-300">Name</label>
                                    <div className="mt-2">
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6 dark:bg-gray-700 dark:text-white"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-300">Email</label>
                                    <div className="mt-2">
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6 dark:bg-gray-700 dark:text-white"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-300">Subject</label>
                                <div className="mt-2">
                                    <input
                                        type="text"
                                        name="subject"
                                        id="subject"
                                        required
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6 dark:bg-gray-700 dark:text-white"
                                        placeholder="How can we help?"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium leading-6 text-gray-900 dark:text-gray-300">Message</label>
                                <div className="mt-2">
                                    <textarea
                                        name="message"
                                        id="message"
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="block w-full rounded-md border border-gray-300 dark:border-gray-600 py-2 px-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm sm:leading-6 dark:bg-gray-700 dark:text-white"
                                        placeholder="Tell us more about your query..."
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full justify-center rounded-md bg-green-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition items-center gap-2"
                            >
                                {loading ? 'Sending...' : (
                                    <>
                                        Send Message <FaPaperPlane className="text-xs" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
