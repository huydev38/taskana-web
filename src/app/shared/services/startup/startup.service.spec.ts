import { TestBed, inject, getTestBed } from '@angular/core/testing';

import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { StartupService } from './startup.service';
import { TaskanaEngineService } from '../taskana-engine/taskana-engine.service';
import { WindowRefService } from '../window/window.service';
import { environment } from '../../../../environments/environment';

describe('StartupService', () => {
  const environmentFile = 'environments/data-sources/environment-information.json';
  const someRestUrl = 'someRestUrl';
  const someLogoutUrl = 'someLogoutUrl';
  const someLoginUrl = 'someLoginUrl';
  const dummyEnvironmentInformation = {
    taskanaRestUrl: someRestUrl,
    taskanaLogoutUrl: someLogoutUrl,
    taskanaLoginUrl: someLoginUrl
  };

  let httpMock;
  let service;
  let mockWindow;

  beforeEach(() => {
    mockWindow = { nativeWindow: { location: { href: '' } } };
    TestBed.configureTestingModule({
      imports: [HttpClientModule, HttpClientTestingModule],
      providers: [StartupService, HttpClient, TaskanaEngineService, { provide: WindowRefService, useValue: mockWindow }]
    });
  });

  beforeEach(() => {
    const injector = getTestBed();
    httpMock = injector.inject(HttpTestingController);
    // UserService provided to the TestBed
    service = injector.inject(StartupService);
  });

  it('should be created', inject([StartupService], () => {
    expect(service).toBeTruthy();
  }));

  it('should initialize rest and logout url from external file', (done) => {
    environment.taskanaRestUrl = '';
    environment.taskanaLogoutUrl = '';
    environment.taskanaLoginUrl = '';
    service.getEnvironmentFilePromise().then((res) => {
      expect(environment.taskanaRestUrl).toBe(someRestUrl);
      expect(environment.taskanaLogoutUrl).toBe(someLogoutUrl);
      expect(environment.taskanaLoginUrl).toBe(someLoginUrl);
      done();
    });
    const req = httpMock.expectOne(environmentFile);
    expect(req.request.method).toBe('GET');
    req.flush(dummyEnvironmentInformation);
    httpMock.verify();
  });

  it('should initialize rest and logout url from external file and override previous config', (done) => {
    environment.taskanaRestUrl = 'oldRestUrl';
    environment.taskanaLogoutUrl = 'oldLogoutUrl';
    environment.taskanaLoginUrl = 'oldLoginUrl';
    service.getEnvironmentFilePromise().then((res) => {
      expect(environment.taskanaRestUrl).toBe(someRestUrl);
      expect(environment.taskanaLogoutUrl).toBe(someLogoutUrl);
      expect(environment.taskanaLoginUrl).toBe(someLoginUrl);
      done();
    });
    const req = httpMock.expectOne(environmentFile);
    expect(req.request.method).toBe('GET');
    req.flush(dummyEnvironmentInformation);
    httpMock.verify();
  });

  it('should redirect to the login page when user information cannot be loaded', async () => {
    jest.spyOn(TestBed.inject(TaskanaEngineService), 'getUserInformation').mockRejectedValue(new Error('Unauthorized'));
    const loadPromise = service.load();

    const environmentRequest = httpMock.expectOne(environmentFile);
    environmentRequest.flush(dummyEnvironmentInformation);

    await loadPromise;

    expect(mockWindow.nativeWindow.location.href).toBe(someLoginUrl);
    httpMock.verify();
  });
});
