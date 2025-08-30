import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-300 py-8">
            <div className="container mx-auto px-4 text-center space-y-6">

                {/* Top Links */}
                <div className="flex flex-wrap justify-center space-x-6 text-sm">
                    <a href="#" className="hover:text-white">Terms of Service</a>
                    <span className="text-gray-500">|</span>
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <span className="text-gray-500">|</span>
                    <a href="#" className="hover:text-white">Security & Compliance Center</a>
                    <span className="text-gray-500">|</span>
                    <a href="#" className="hover:text-white">Blog</a>
                    <span className="text-gray-500">|</span>
                    <a href="#" className="hover:text-white">API</a>
                </div>

                {/* Social Icons */}
                <div className="flex justify-center space-x-6 text-xl">
                    <a href="#"><FaInstagram className="hover:text-white" /></a>
                    <a href="#"><FaFacebook className="hover:text-white" /></a>
                    <a href="#"><FaTwitter className="hover:text-white" /></a>
                </div>

                {/* Divider */}
                <hr className="border-gray-600 w-2/3 mx-auto" />

                {/* Copyright */}
                <p className="text-sm text-gray-400">© 2025 NavedAgency. All rights reserved.</p>
            </div>
        </footer>
    );
}
