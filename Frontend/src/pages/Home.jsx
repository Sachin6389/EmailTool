
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Hero Section */}
        <div className="text-center">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            Smart Cold Email Outreach Platform
          </span>

          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Cold Email Automation Platform
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Simplify your email outreach with personalized cold emails.
            Create campaigns, manage recipients, and connect with potential
            clients, recruiters, and business partners — all from one platform.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Powerful Features for Email Outreach
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <div className="text-3xl mb-4">✉️</div>
              <h3 className="text-xl font-semibold text-blue-600 mb-3">
                Create Email Campaigns
              </h3>
              <p className="text-gray-600">
                Create professional cold email campaigns with customized
                subjects and personalized email content for your audience.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <div className="text-3xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-green-600 mb-3">
                Manage Recipients
              </h3>
              <p className="text-gray-600">
                Organize multiple recipients, manage contact information,
                and send targeted emails to the right audience.
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition">
              <div className="text-3xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold text-purple-600 mb-3">
                AI-Powered Personalization
              </h3>
              <p className="text-gray-600">
                Generate personalized email content using AI to make
                your outreach more relevant, engaging, and professional.
              </p>
            </div>

          </div>
        </div>

        {/* Workflow Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-blue-600 mb-4">01</div>
              <h3 className="text-xl font-semibold mb-3">
                Add Recipients
              </h3>
              <p className="text-gray-600">
                Add recipient details and organize your potential
                customers, clients, or professional contacts.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-4">02</div>
              <h3 className="text-xl font-semibold mb-3">
                Generate Emails
              </h3>
              <p className="text-gray-600">
                Create customized email messages with AI assistance
                and review them before sending.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-purple-600 mb-4">03</div>
              <h3 className="text-xl font-semibold mb-3">
                Launch Outreach
              </h3>
              <p className="text-gray-600">
                Send your campaigns and manage your outreach
                activities from a centralized dashboard.
              </p>
            </div>

          </div>
        </div>

        {/* Purpose Section */}
        <div className="mt-20 bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            About Our Cold Email Platform
          </h2>

          <p className="text-gray-600 leading-8">
            Our Cold Email Platform helps professionals, startups,
            freelancers, and businesses simplify their email outreach.
            It provides tools to create personalized email campaigns,
            manage recipient lists, and generate engaging email content
            with AI assistance. The goal is to save time, improve
            communication, and build meaningful professional connections
            through effective and responsible email outreach.
          </p>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-blue-600 rounded-2xl p-10 text-white shadow-lg">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Simplify Your Email Outreach?
          </h2>

          <p className="text-blue-100 mb-6">
            Start creating personalized cold email campaigns today.
          </p>

          
        </div>

      </div>
    </div>
  );
}

export default Home;
