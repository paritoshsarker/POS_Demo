import React from "react";
import { Link } from "react-router-dom";
import img404 from '../assets/error404.svg';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <div id="layoutError">
        <div id="layoutError_content">
          <main>
            <div class="container">
              <div class="row justify-content-center">
                <div class="col-lg-6">
                  <div class="text-center mt-4">
                    <img class="mb-4 img-error" src={img404} />
                    <p class="lead">This requested URL was not found on this server.</p>
                    <Link
                      to="/"
                      className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Go Back Home
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
        <div id="layoutError_footer">
          <footer class="py-4 bg-light mt-auto">
            <div class="container-fluid px-4">
              <div class="d-flex align-items-center justify-content-between small">
                <div class="text-muted">Copyright &copy; Your Website 2023</div>
                <div>
                  <a href="#">Privacy Policy</a>
                  &middot;
                  <a href="#">Terms &amp; Conditions</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

    </div>
  );
};

export default NotFound;
